terraform {
  required_version = ">= 1.0"
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
    tls = { source = "hashicorp/tls", version = "~> 4.0" }
  }
}

provider "aws" {
  region = var.aws_region
}

# Generate SSH key pairs
resource "tls_private_key" "key_pair_1" {
  algorithm = "RSA"
  rsa_bits  = 4096
}

resource "tls_private_key" "key_pair_2" {
  algorithm = "RSA"
  rsa_bits  = 4096
}

# AWS Key Pairs
resource "aws_key_pair" "ec2_key_1" {
  key_name   = "${var.project_name}-key-1"
  public_key = tls_private_key.key_pair_1.public_key_openssh
}

resource "aws_key_pair" "ec2_key_2" {
  key_name   = "${var.project_name}-key-2"
  public_key = tls_private_key.key_pair_2.public_key_openssh
}

# EC2 Security Group
resource "aws_security_group" "ec2_sg" {
  name        = "${var.project_name}-ec2-sg"
  description = "Security group for EC2"
  vpc_id      = var.vpc_id

  ingress {
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = [var.ssh_allowed_cidr]
  }

  ingress {
    from_port   = 8000
    to_port     = 8000
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "${var.project_name}-sg"
  }
}

# ALB
resource "aws_lb" "django_alb" {
  name               = "${var.project_name}-alb"
  internal           = false
  load_balancer_type = "application"
  security_groups    = [aws_security_group.ec2_sg.id]
  subnets            = var.public_subnets

  enable_deletion_protection = false

  tags = {
    Name = "${var.project_name}-alb"
  }
}

# Target Group for backend1
resource "aws_lb_target_group" "django_tg_1" {
  name        = "${var.project_name}-tg-1"
  port        = 8000
  protocol    = "HTTP"
  vpc_id      = var.vpc_id
  target_type = "instance"

  health_check {
    path                = "/"
    protocol            = "HTTP"
    healthy_threshold   = 2
    unhealthy_threshold = 3
    timeout             = 5
    interval            = 30
    matcher             = "200"
  }

  tags = { Name = "${var.project_name}-tg-1" }
}

# Target Group for backend2
resource "aws_lb_target_group" "django_tg_2" {
  name        = "${var.project_name}-tg-2"
  port        = 8000
  protocol    = "HTTP"
  vpc_id      = var.vpc_id
  target_type = "instance"

  health_check {
    path                = "/"
    protocol            = "HTTP"
    healthy_threshold   = 2
    unhealthy_threshold = 3
    timeout             = 5
    interval            = 30
    matcher             = "200"
  }

  tags = { Name = "${var.project_name}-tg-2" }
}

# ALB Listener forwarding to backend1 and backend2
resource "aws_lb_listener" "django_listener" {
  load_balancer_arn = aws_lb.django_alb.arn
  port              = 80
  protocol          = "HTTP"

  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.django_tg_1.arn
  }
}

# Launch Template for backend1
resource "aws_launch_template" "django_lt_1" {
  name_prefix   = "${var.project_name}-lt-1-"
  image_id      = var.ami_id
  instance_type = "t2.micro"
  key_name      = aws_key_pair.ec2_key_1.key_name

  network_interfaces {
    associate_public_ip_address = true
    security_groups             = [aws_security_group.ec2_sg.id]
  }

  tag_specifications {
    resource_type = "instance"
    tags = { Name = "${var.project_name}-backend1" }
  }

  user_data = base64encode(<<-EOF
    #!/bin/bash
    yum update -y
    yum install -y python3 python3-pip git
    echo "Backend1 ready"
  EOF
  )
}

# Launch Template for backend2
resource "aws_launch_template" "django_lt_2" {
  name_prefix   = "${var.project_name}-lt-2-"
  image_id      = var.ami_id
  instance_type = "t2.micro"
  key_name      = aws_key_pair.ec2_key_2.key_name

  network_interfaces {
    associate_public_ip_address = true
    security_groups             = [aws_security_group.ec2_sg.id]
  }

  tag_specifications {
    resource_type = "instance"
    tags = { Name = "${var.project_name}-backend2" }
  }

  user_data = base64encode(<<-EOF
    #!/bin/bash
    yum update -y
    yum install -y python3 python3-pip git
    echo "Backend2 ready"
  EOF
  )
}

# ASG for backend1
resource "aws_autoscaling_group" "django_asg_1" {
  name_prefix         = "${var.project_name}-asg-1"
  vpc_zone_identifier = var.public_subnets
  desired_capacity    = var.desired_capacity
  min_size            = var.min_size
  max_size            = var.max_size
  target_group_arns   = [aws_lb_target_group.django_tg_1.arn]

  launch_template {
    id      = aws_launch_template.django_lt_1.id
    version = "$Latest"
  }

  tag {
    key                 = "Name"
    value               = "${var.project_name}-backend1"
    propagate_at_launch = true
  }
}

# ASG for backend2
resource "aws_autoscaling_group" "django_asg_2" {
  name_prefix         = "${var.project_name}-asg-2"
  vpc_zone_identifier = var.public_subnets
  desired_capacity    = var.desired_capacity
  min_size            = var.min_size
  max_size            = var.max_size
  target_group_arns   = [aws_lb_target_group.django_tg_2.arn]

  launch_template {
    id      = aws_launch_template.django_lt_2.id
    version = "$Latest"
  }

  tag {
    key                 = "Name"
    value               = "${var.project_name}-backend2"
    propagate_at_launch = true
  }
}

# Output SSH private keys
output "backend1_private_key" {
  value     = tls_private_key.key_pair_1.private_key_pem
  sensitive = true
}

output "backend2_private_key" {
  value     = tls_private_key.key_pair_2.private_key_pem
  sensitive = true
}

output "alb_dns_name" {
  value = aws_lb.django_alb.dns_name
}
