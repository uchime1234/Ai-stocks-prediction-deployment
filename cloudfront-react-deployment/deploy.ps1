# PowerShell deployment script

# Set variables
$ACCOUNT_ID = "026395503692"
$FRONTEND_BUCKET = "my-frontend-bucket-send"

# Change to Terraform directory
cd terraform

# Initialize and deploy Terraform
terraform init
terraform plan
terraform apply -auto-approve

# Return to root directory
cd ..

# Change to frontend directory (handle spaces in name)
cd "Ai-investment and stock prediction"

# Install dependencies and build
npm install
npm run build

# Return to root directory
cd ..

# Sync built files to S3 bucket
aws s3 sync "Ai-investment and stock prediction/dist" "s3://$FRONTEND_BUCKET" --delete