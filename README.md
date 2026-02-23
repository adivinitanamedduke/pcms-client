# Pcms

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

#SSL Certificates: mkcert Setup
mkcert is a zero-config tool that creates locally-trusted development certificates. It is more reliable for Angular than standard self-signed certs. [3]
Install mkcert: choco install mkcert (Windows) or brew install mkcert (Mac).
Setup local CA: mkcert -install
Generate Certs for Angular:
Inside your ClientApp folder, run:
bash
mkcert localhost

This creates localhost.pem and localhost-key.pem.
Configure package.json:
Update your start script to use these specific files:
json
"start": "ng serve --ssl --ssl-cert localhost.pem --ssl-key localhost-key.pem"


Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
