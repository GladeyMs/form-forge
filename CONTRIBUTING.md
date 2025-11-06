# Contributing to Reactive Form Forge

Thank you for your interest in contributing to Reactive Form Forge! This document provides guidelines and information for contributors.

## Development Setup

1. Clone the repository:

```bash
git clone https://github.com/GladeyMs/reactive-form-forge.git
cd reactive-form-forge
```

2. Install dependencies:

```bash
bun install
```

3. Build the project:

```bash
bun run build
```

## Project Structure

```
reactive-form-forge/
├── src/
│   ├── components/
│   │   ├── Form/          # Main form component
│   │   └── Grid/          # Grid system components
│   ├── hooks/
│   │   ├── useForm.ts     # Form state management hook
│   │   └── useDebounce.ts # Debounce utility hook
│   ├── modules/
│   │   ├── Form/          # Form module with buttons
│   │   └── FormDialog/    # Dialog form component
│   └── index.ts           # Main export file
├── examples/              # Usage examples
└── README.md
```

## Code Style

- We use TypeScript for all code
- Follow the existing code style
- Use meaningful variable and function names
- Add JSDoc comments for public APIs
- Keep functions small and focused

## TypeScript Guidelines

- Always provide proper types (no `any` unless absolutely necessary)
- Use generics for reusable components
- Export all public types
- Use type inference where possible

## Testing

Before submitting a PR:

1. Ensure your code compiles without errors:

```bash
bun run build
```

2. Test your changes manually with the examples
3. Add examples for new features

## Pull Request Process

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### PR Guidelines

- Provide a clear description of the changes
- Link any related issues
- Update documentation if needed
- Ensure code passes type checking

## Adding New Features

When adding new features:

1. **Components**: Add to `src/components/`
2. **Hooks**: Add to `src/hooks/`
3. **Modules**: Add to `src/modules/`
4. **Exports**: Update `src/index.ts`
5. **Documentation**: Update README.md
6. **Examples**: Add usage examples

## Documentation

- Update README.md for new features
- Add JSDoc comments for new public APIs
- Include TypeScript examples
- Update type definitions

## Version Control

- Use semantic versioning (MAJOR.MINOR.PATCH)
- Document breaking changes
- Update CHANGELOG (if exists)

## Questions?

Feel free to open an issue for:

- Bug reports
- Feature requests
- Questions about contributing
- Documentation improvements

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
