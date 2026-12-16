#!/bin/bash

npm test
TEST_EXIT_CODE=$?

TIMESTAMP=$(date +"%Y-%m-%d_%H-%M-%S")
S3_DESTINATION="s3://${S3_BUCKET_NAME}/reports/${TIMESTAMP}"

echo "Uploading playwright reports to ${S3_DESTINATION}..."
aws s3 sync ./playwright-report "${S3_DESTINATION}" --region ${AWS_REGION:-us-east-1}

exit $TEST_EXIT_CODE