variable "project_name" {
  description = "Name prefix for all resources"
  type        = string
}

variable "aws_region" {
  description = "AWS region to deploy resources"
  type        = string
}


variable "vpc_id" {
  description = "The ID of the VPC where resources will be deployed"
  type        = string
}

variable "public_subnets" {
  description = "List of public subnet IDs to use for ASGs"
  type        = list(string)
}

variable "key_pair_name" {
  description = "Name of the EC2 Key Pair to use for SSH"
  type        = string
}

variable "instance_type_1" {
  description = "Instance type for the first Django backend"
  type        = string
  default     = "t2.micro"
}

variable "instance_type_2" {
  description = "Instance type for the second Django backend"
  type        = string
  default     = "t2.micro"
}

variable "ssh_allowed_cidr" {
  description = "CIDR block allowed to SSH into EC2 instances"
  type        = string
}

variable "ami_id" {
  description = "AMI ID for Amazon Linux 2"
  type        = string
}

# Auto Scaling Group size
variable "desired_capacity" {
  description = "Desired number of EC2 instances for ASG"
  type        = number
  default     = 1
}

variable "min_size" {
  description = "Minimum number of EC2 instances for ASG"
  type        = number
  default     = 1
}

variable "max_size" {
  description = "Maximum number of EC2 instances for ASG"
  type        = number
  default     = 1
}
