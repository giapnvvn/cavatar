## Run local (node 18)
yarn run dev

## Using Docker to deploy to GCloud

1. Create file "Dockerfile", "Docker-composer.yml", ".dockerignore" in root folder

In dockerfile, there is a line which specifies the environment to deploy

ENV NODE_ENV production

So, it is required to have a relevance .env file, for example

.env.production
.env.develop

2. Install Docker Desktop to have docker-compose
3. Install GCloud CLI: https://cloud.google.com/sdk/docs/install > rund ./install.sh and ./gcloud init
4. Create new project on Google Cloud Platform
5. Build Docker Image

gcloud builds submit --tag gcr.io/[PRORJECT-ID]/[BUILD] --project [PROJECT-ID]

--> ex: gcloud builds submit --tag gcr.io/cavatar/dev --project cavatar

6. Deploy to gcloud service

gcloud run deploy --image gcr.io/[PRORJECT-ID]/[BUILD] --project [PROJECT-ID] --platform managed


## additional 
go to Cloud Run > Revisions > choose revision to deploy after commit and successful build