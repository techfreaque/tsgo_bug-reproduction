# tsgo Panic Reproduction: Type Predicate Parameter Mismatch

## Bug Description

`tsgo` crashes with a panic when encountering a type predicate where the parameter name in the predicate doesn't match the actual function parameter name.

## Error Message

```
panic: runtime error: index out of range [-1]

goroutine 50680 [running]:
github.com/microsoft/typescript-go/internal/checker.(*Checker).getTypePredicateArgument(0xc04dfc3300?, 0xc074369120, 0xc00a119ea8?)
        github.com/microsoft/typescript-go/internal/checker/flow.go:2409 +0xac
github.com/microsoft/typescript-go/internal/checker.(*Checker).narrowTypeByTypePredicate(0xc0256fcc08, 0xc04484e060, 0xc1c4249d40, 0xc074369120, 0xc03e328d98?, 0x1)
        github.com/microsoft/typescript-go/internal/checker/flow.go:307 +0x75
```

## Reproduction Steps

1. Navigate to this directory
2. Run: `bunx tsgo --noEmit --project tsconfig.json`
3. Observe the panic

## Root Cause

In `minimal-repro.ts`, the function `isTypeA` has:
- Parameter name: `_value`
- Type predicate: `value is TypeA` (references `value` without underscore)

This mismatch causes `getTypePredicateArgument` to fail when trying to find the parameter, resulting in an index of -1.

## Expected Behavior

`tsgo` should either:
1. Report a type error about the mismatched parameter name (like `tsc` does)
2. Handle the error gracefully without panicking

## Actual Behavior

`tsgo` panics with "index out of range [-1]"

## Environment

- tsgo version: 7.0.0-dev.20251118.1
- TypeScript version: 5.9.3
- OS: Linux (Manjaro)

## Workaround

Fix the parameter name to match the type predicate:

```typescript
// Option 1: Remove underscore from parameter
function isTypeA(
  value: UnionType,
): value is TypeA {
  return true;
}

// Option 2: Add underscore to type predicate
function isTypeA(
  _value: UnionType,
): _value is TypeA {
  return true;
}
```

## Note

Regular TypeScript compiler (`tsc`) handles this correctly and reports a type error.

