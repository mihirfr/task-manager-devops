pipeline {
    agent any

    environment {
        APP_NAME = 'task-manager-devops'
        IMAGE_NAME = 'task-manager-devops'
        CONTAINER_NAME = 'task-manager-devops-container'
        APP_PORT = '3000'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build') {
            steps {
                bat 'npm.cmd install'
                bat 'npm.cmd run build'
                bat 'docker build -t %IMAGE_NAME%:latest .'
            }
        }

        stage('Test') {
            steps {
                bat 'npm.cmd test'
            }
        }

        stage('Code Quality') {
            steps {
                withSonarQubeEnv('SonarQube') {
                    bat 'sonar-scanner.bat'
                }
            }
        }

        stage('Security') {
            steps {
                bat 'npm.cmd audit --audit-level=high || exit /b 0'
                bat 'trivy fs --severity HIGH,CRITICAL . || exit /b 0'
            }
        }

        stage('Deploy') {
            steps {
                bat 'docker stop %CONTAINER_NAME% || exit /b 0'
                bat 'docker rm %CONTAINER_NAME% || exit /b 0'
                bat 'docker run -d --name %CONTAINER_NAME% -p %APP_PORT%:3000 %IMAGE_NAME%:latest'
            }
        }

        stage('Release') {
            steps {
                script {
                    def version = "v1.0.${env.BUILD_NUMBER}"
                    bat "docker tag %IMAGE_NAME%:latest %IMAGE_NAME%:${version}"
                    echo "Released Docker image version: ${version}"
                }
            }
        }

        stage('Monitoring') {
            steps {
                bat 'curl http://localhost:%APP_PORT%/health'
                echo 'Monitoring health check completed successfully.'
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully.'
        }
        failure {
            echo 'Pipeline failed.'
        }
    }
}