# Create project directory
Write-Host "`ncreating rds data based" -ForegroundColor Green

cd terraform

# Save all the .tf files above in this directory

# Initialize Terraform
terraform init

# Plan the deployment
terraform plan

# Apply the configuration
terraform apply
# Type 'yes' when prompted