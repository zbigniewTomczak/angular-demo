# Angular Learning Demo

A comprehensive Angular 21 demo project showcasing all major Angular features with practical examples.

## Features Demonstrated

- ✅ **Components** - @Input, @Output, component communication
- ✅ **Services & Dependency Injection** - Creating and using services
- ✅ **Routing** - Navigation, route parameters, lazy loading
- ✅ **Forms** - Template-driven and reactive forms with validation
- ✅ **HTTP Client** - API calls, GET/POST requests
- ✅ **Directives** - Built-in and custom directives
- ✅ **Pipes** - Built-in and custom pipes for data transformation
- ✅ **Lifecycle Hooks** - Component lifecycle management

## Prerequisites

- Node.js (v18.x or v20.x LTS recommended)
- npm (comes with Node.js)

## Installation

1. Install dependencies:
```bash
npm install
```

## Development

Run the development server:
```bash
npm start
```

Navigate to `http://localhost:4200/` in your browser.

## Project Structure

```
src/
├── app/
│   ├── components-demo/     # Component communication examples
│   ├── services-demo/       # Service and DI examples
│   ├── routing-demo/        # Routing examples
│   ├── forms-demo/          # Form examples
│   ├── http-demo/           # HTTP client examples
│   ├── directives-demo/     # Directive examples
│   ├── pipes-demo/          # Pipe examples
│   ├── lifecycle-demo/      # Lifecycle hooks examples
│   └── services/            # Shared services
```

## Key Angular Concepts Covered

### Components
- Standalone components (Angular 17+)
- Component inputs and outputs
- Parent-child communication
- Signals for reactive state

### Services
- Dependency injection with `inject()`
- Singleton services
- Shared state management
- Service communication

### Routing
- Route configuration
- Lazy loading components
- Navigation methods
- RouterLink directive

### Forms
- Template-driven forms
- Reactive forms with FormBuilder
- Form validation
- Form controls

### HTTP Client
- GET requests
- POST requests
- Error handling
- Observable subscriptions

### Directives
- Structural directives (@if, @for)
- Attribute directives ([ngClass], [ngStyle])
- Custom directives

### Pipes
- Built-in pipes (date, currency, uppercase, etc.)
- Custom pipes
- Pipe parameters

### Lifecycle Hooks
- ngOnInit
- ngOnDestroy
- ngAfterViewInit
- ngAfterViewChecked

## Modern Angular Features

This project uses Angular 21 features:
- **Standalone Components** - No NgModules required
- **Signals** - Reactive primitives for state
- **Control Flow** - New @if, @for, @switch syntax
- **inject() function** - Modern dependency injection

## Build

Build for production:
```bash
npm run build
```

## Testing

Run tests:
```bash
npm test
```

## Learn More

- [Angular Documentation](https://angular.dev)
- [Angular Tutorials](https://angular.dev/tutorials)
- [Angular CLI](https://angular.dev/tools/cli)

## Notes

- This project uses Angular 21.0.0
- All components are standalone (no NgModules)
- Modern control flow syntax (@if, @for) is used throughout
- Signals are used for reactive state management
