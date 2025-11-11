pipeline {
    agent any

    environment {
        REGISTRY_NAME = credentials('REGISTRY_NAME')  // Assuming you have stored it as a Jenkins credential
        SERVER_NAME = credentials('SERVER_NAME')      // Assuming you have stored it as a Jenkins credential
        SSH_CREDENTIALS_devstable = 'ssh-key-devstable'
        // Shared counter file location (persistent across builds)
        COUNTER_FILE = "/var/jenkins_home/tag_counters/mna-driller-plugin.counter"
    }

    stages {
        stage('Checkout') {
            when{
               anyOf{
                 branch 'dev'
            }}
            steps {
                checkout scm  // This will check out the code from GitLab automatically
            }
        }
         stage('Generate Unique Tag') {
            when{
               anyOf{
                 branch 'dev'
            }}
            steps {
                script {
                    // Create directory if it doesn't exist
                    sh "mkdir -p /var/jenkins_home/tag_counters"
                    
                    // Initialize counter file if missing
                    if (!fileExists(env.COUNTER_FILE)) {
                        sh "echo 0 > ${env.COUNTER_FILE}"
                    }
                    
                    // Atomic increment using shell commands
                    env.TAG = sh(script: """
                        # Use file locking via flock
                        flock ${env.COUNTER_FILE} -c 'read current < ${env.COUNTER_FILE}; echo \$((current + 1)) > ${env.COUNTER_FILE}; echo \$((current + 1))'
                    """, returnStdout: true).trim()
                    
                    env.TAG = "release.${env.TAG}"
                    echo "Using tag: ${env.TAG}"
                }
            }
        }

        stage('Build and Push Docker Image') {
            when{
               anyOf{
                 branch 'dev'
            }}
            steps {
                script {
                    // Build and push the Docker image
                    sh """
                        az acr login --name $REGISTRY_NAME
                        docker build -t $SERVER_NAME/mna-driller-plugin:$TAG -f Dockerfile .
                        az acr login --name $REGISTRY_NAME
                        docker push $SERVER_NAME/mna-driller-plugin:$TAG
                    """
                }
            }
        }
        stage('Deploy to Staging') {
            when{
                anyOf{
                    branch 'dev'
                }
            }
            steps {
                script {
                    sshagent([SSH_CREDENTIALS_devstable]) {
                        // Deploy to the server over SSH
                        sh """
                            ssh penta@devstable.penta-b.net "echo 'mna-driller-plugin' | ./removecontainer.sh && \
                            az acr login --name $REGISTRY_NAME && \
                             docker pull $SERVER_NAME/mna-driller-plugin:$TAG && \
                            sudo docker run -d --name mna-driller-plugin  -e GATEWAY_URL=https://devstable.penta-b.net \
                            -p 1677:80 --restart always $SERVER_NAME/mna-driller-plugin:$TAG"
                        """
                    }
                }
            }
        }


       
      
       
    }

    post {
        always {
            echo 'Cleaning up...'
            sh 'sudo docker system prune -f || true'
        }
        failure {
            echo 'Build failed!'
        }
    }
}


