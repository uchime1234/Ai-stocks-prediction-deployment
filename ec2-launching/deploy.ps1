# Initialize and deploy

# Create project directory
 Build backend
Write-Host "`nlaunching ec2 instances for the backend" -ForegroundColor Green

cd terraform

terraform init

terraform plan 

terraform apply