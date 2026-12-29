pipeline {
    agent any
    triggers { githubPush() }
    stages {
        stage('Install') {
            steps { sh 'npm install' }
        }
        stage('Test') {
            steps { sh 'node --check server.js && node --test' }
        }
        stage('Deploy') {
            steps {
                sh '''sudo -u ubuntu -H bash -ec "cd /home/ubuntu/express-app
                git fetch origin && git reset --hard origin/main
                npm install
                pm2 restart express"'''
            }
        }
    }
}