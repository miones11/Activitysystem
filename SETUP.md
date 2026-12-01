# Running Reactivities

This project has a React/TypeScript frontend and an ASP.NET Core API backend.

## Prerequisites

- **Node.js 22 LTS (22.12 or newer)**, which includes npm.
- **.NET 10 SDK**.
- A modern web browser.

Git and an editor such as Visual Studio or VS Code are optional. The project uses SQLite, which does not require a separate database server installation. The API restores its NuGet packages and applies database migrations when it starts.

## Start the backend

Open a terminal at the repository root and run:

```powershell
cd .\API
dotnet run --launch-profile http
```

The `http` launch profile is configured to serve the API over HTTPS at `https://localhost:5001`. The frontend's development environment is configured to use that address.

If the browser reports that the local HTTPS certificate is untrusted, trust the .NET development certificate:

```powershell
dotnet dev-certs https --trust
```

## Start the frontend

Open a second terminal at the repository root and run:

```powershell
cd .\client
npm ci
npm run dev
```

Vite starts the frontend at `http://localhost:3000`. Keep both the API and frontend terminals running while using the app.

## Optional: database migrations

You do not need the Entity Framework CLI just to run the application. If you need to create or manage migrations, install the .NET 10-compatible `dotnet-ef` tool:

```powershell
dotnet tool install --global dotnet-ef
```

## Photo uploads

Photo uploads require valid Cloudinary settings. Configure the `CloudinarySettings` values (`CloudName`, `ApiKey`, and `ApiSecret`) using a secure configuration source such as .NET User Secrets or environment variables. Do not commit credentials to source control or include them in this document.
