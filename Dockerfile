FROM mcr.microsoft.com/playwright:v1.66.0-noble

# Install AWS CLI v2
RUN apt-get update && apt-get install -y curl unzip && \
    curl -fsSL "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip" && \
    unzip -q awscliv2.zip && \
    ./aws/install && \
    rm -rf awscliv2.zip ./aws && \
    apt-get clean && rm -rf /var/lib/apt/lists/*


WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

RUN chmod +x run-tests.sh
CMD ["./run-tests.sh"]