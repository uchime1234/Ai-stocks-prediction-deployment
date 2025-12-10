# AI Stocks Prediction & Investment Platform

📊 Overview

A comprehensive full-stack AI-powered stock prediction and investment platform that leverages machine learning, real-time market data, and LLM-based financial advice. The system consists of multiple Django backends, a React frontend, and automated AWS infrastructure deployment using Terraform.

🏗️ Architecture Overview

Here is the file struchure pic:

<img width="1920" height="1016" alt="ai stocks folder" src="https://github.com/user-attachments/assets/a086354c-fa00-49d5-87e4-c701c372ce32" />


# System Components
- Backend 1 (Ai-investment-backend2/ai_investment_2): Market data processing, news collection, predictions
- Backend 2 (ai-investment-backend): User authentication, stock performance, LLM advice
- Frontend (cloudfront-react-deployment): React Vite application
- Infrastructure: AWS services with Terraform automation

Here is the diagram with the aws services used: 

![6bf23ad9-cc43-4706-bf19-76ca547e5288](https://github.com/user-attachments/assets/7f7970b5-6079-4394-8b79-6b6d3eeccb2f)


# AWS Services Used
- EC2 & Auto Scaling Groups: Host Django backends with automatic scaling
- Application Load Balancer: Distributes traffic between backend instances
- RDS PostgreSQL: Managed database service
- S3 & CloudFront: Frontend hosting with CDN
- VPC & Networking: Secure network infrastructure with public/private subnets
- Security Groups: Network security rules


📁 Project Structure
```
Ai-stocks-prediction-deployment/
├── Ai-investment-backend2/
│   └── ai_investment_2/          # Backend 1: Market data & predictions
├── ai-investment-backend/        # Backend 2: Auth & LLM advice
├── cloudfront-react-deployment/
│   ├── Ai-investment and stock prediction/  # React frontend
│   ├── terraform/               # CloudFront infrastructure code
│   └── deploy.ps1              # Frontend deployment script
├── database_terraform/          # RDS database infrastructure
└── ec2-launching/              # EC2 & ALB infrastructure
```

🚀 Getting Started
Prerequisites

- Python 3.8+
- Node.js 16+
- PostgreSQL
- AWS Account
- Terraform CLI
- AWS CLI configured

API Keys:

- Finnhub API
- Groq LLM API
- Stock Performance API

📋 Step-by-Step Deployment

Step 1: Database Setup

( powershell)

- cd database_terraform
- # Update terraform.tfvars with your credentials
- terraform init
- terraform plan
- terraform apply

Step 2: EC2 Backend Infrastructure

(powershell)

- cd ec2-launching
- ( Update terraform.tfvars with your VPC details)
- terraform init
- terraform plan
- terraform apply

Step 3: Backend 1 Setup (Market Data)

(bash)
- cd Ai-investment-backend2/ai_investment_2
- python -m venv venv
- On Windows: venv\Scripts\activate
- pip install -r requirements.txt

Configuration:
- Update settings.py with RDS database credentials
- Replace Finnhub API key in fetch_market_news.py
- Update other API credentials in views
- Run on port 2000

<img width="1920" height="1080" alt="ec2 requirement installs" src="https://github.com/user-attachments/assets/59d70e42-6c11-4fb7-b9c9-11395aa6befb" />


bash
- python manage.py runserver 2000

Step 4: Backend 2 Setup (Auth & LLM)

bash
- cd ai-investment-backend
- python -m venv venv
- source venv/bin/activate
- pip install -r requirements.txt

Configuration:
- Update settings.py with database credentials
- Add Groq LLM API key in views.py
- Add Stock Performance API key
- Run on port 8000:

bash
- python manage.py runserver 8000
- Step 5: Frontend Deployment

(powershell)
- cd cloudfront-react-deployment
- Update deploy.ps1 with your AWS Account ID
- .\deploy.ps1

🔧 Infrastructure Details
- Database Infrastructure (database_terraform/)
- RDS PostgreSQL 16.4 in private subnets
- VPC with public/private subnet architecture
- NAT Gateway for outbound internet access
- Security Groups restricting database access
- Automated 120-second wait for RDS initialization
- EC2 Backend Infrastructure (ec2-launching/)
- Two Auto Scaling Groups for high availability
- Application Load Balancer with two target groups
- Launch Templates for each backend service
- SSH Key Pair generation for secure access
- Security Groups allowing ports 22 (SSH) and 8000 (HTTP)
- Frontend Infrastructure (cloudfront-react-deployment/)
- S3 Bucket for static hosting
- CloudFront CDN with OAI (Origin Access Identity)
- Terraform automation for infrastructure as code
- PowerShell deployment script for build and sync

here is the pic of my ec2 command: 

<img width="1920" height="1080" alt="ec2 commands" src="https://github.com/user-attachments/assets/208d6d77-efa2-4202-ab97-fefd78581691" />

here is the pic of the my database security groups inbound rule:

<img width="1920" height="1080" alt="for allowing backend 2 tools security groups" src="https://github.com/user-attachments/assets/5ea620e8-5e74-4ffa-b4cf-9881f6a459a8" />


🔒 Security Notes
- API keys and secrets should be stored in environment variables
- Database passwords are marked as sensitive in Terraform
- SSH keys are generated automatically and output securely
- Security groups follow least-privilege principles
- All infrastructure is defined as code for reproducibility

📈 Application Features
- Backend 1 (Market Data Service)
- Real-time trading market news collection
- Top movers tracking and updates
- Market predictions using AI models
- Stock allocation recommendations

Backend 1 migrating to postgrsql pic: 

<img width="1920" height="1080" alt="migrate ec2 servers" src="https://github.com/user-attachments/assets/e7d30935-e9a4-4d58-8a19-16072fc1c0dc" />

Backend 2 (User & LLM Service)
- User authentication (login/forgot password)
- Stock performance API integration
- Groq LLM model for investment advice
- Portfolio management


Frontend
- Interactive dashboard for stock visualization
- Real-time market data displa
- Portfolio management interface
- AI-generated investment insights

Here is a pic of my cloud front: 

<img width="1920" height="1080" alt="global cloud fron" src="https://github.com/user-attachments/assets/12117500-bdbc-403c-ad95-2caa3e5c7c55" />

Here is the react app going live on cloud front: 

<img width="1920" height="1080" alt="everything smooth" src="https://github.com/user-attachments/assets/c0bad25a-69dd-4c27-956e-56dcc7ba38a6" />



🛠️ Maintenance & Operations
- Updating Backends
- Push code changes to repository
- The Auto Scaling Groups will deploy new instances with updated launch templates
- ALB automatically routes traffic to healthy instances

<img width="1920" height="1080" alt="server running" src="https://github.com/user-attachments/assets/db2fa64e-f905-4b0c-a146-8f89f3678a80" />



Scaling
- Modify desired_capacity, min_size, and max_size in terraform.tfvars
- Re-run terraform apply to update Auto Scaling Groups

Monitoring
- Check ALB target group health
- Monitor RDS performance metrics
- Review CloudFront access logs
- Track EC2 instance health

⚠️ Important Notes
- Cost Awareness: Running AWS resources incurs costs. Destroy infrastructure when not in use:

bash
- terraform destroy

```
API Rate Limits: Configure appropriate rate limiting for external APIs
Database Backups: Enable automated backups in production
Security Updates: Regularly update dependencies and AMIs
```

🆘 Troubleshooting

Common Issues
- Database Connection Failed: Check security group rules and credentials
- API Keys Not Working: Verify keys are correctly set in environment variables
- Terraform Errors: Ensure AWS credentials are properly configured
- Build Failures: Check Node.js and Python version compatibility

Logs Location

- EC2: /var/log/cloud-init-output.log
- Django: Application logs in respective backend directories
- Terraform: State files in .terraform directories

Here is another pic of the diagram we are trying to automate: 

<img width="1536" height="1024" alt="ChatGPT Image Dec 10, 2025, 01_12_53 PM" src="https://github.com/user-attachments/assets/44fd90b5-cb31-429b-868a-5510eb2eaf5c" />


📄 License
This project is for educational and demonstration purposes. Ensure compliance with API provider terms of service and AWS usage policies.

🤝 Contributing
- Fork the repository
- Create a feature branch
- Commit changes
- Push to the branch

Open a Pull Request

Note: This is a demonstration project. For production use, implement additional security measures, monitoring, and compliance controls.
