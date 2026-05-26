# # Use node 20-alpine as the base image
# FROM node:20-alpine

# # Set the working directory in the container
# WORKDIR /app

# # Copy the package.json and package-lock.json to install dependencies
# COPY package.json package-lock.json ./

# # Install the npm dependencies
# RUN npm install

# # Copy everything from the parent directory to /app
# COPY .. /app

# # Build the project
# RUN npm run build

# # Expose the port
# EXPOSE 8002

# # Start the app
# CMD ["npm", "run", "dev"]

FROM node:20-alpine

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install

COPY . .

RUN npm run build

# Install a production-grade static file server
RUN npm install -g serve

EXPOSE 8002

# Serve the compiled files (change 'dist' to 'build' if using Create React App)
CMD ["serve", "-s", "dist", "-l", "8002"]

