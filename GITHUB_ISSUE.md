# Panic: index out of range [-1] on type predicate parameter mismatch

## Description

`tsgo` panics when a type predicate references a parameter name that doesn't match the function parameter.

## Reproduction

```typescript
type TypeA = { kind: 'a' };
type TypeB = { kind: 'b' };
type UnionType = TypeA | TypeB;

function isTypeA(
  _value: UnionType
): value is TypeA {  // "value" doesn't match parameter "_value"
  return true;
}

function test(input: UnionType): void {
  if (isTypeA(input)) {
    console.log(input.kind);
  }
}
```

Run: `tsgo --noEmit`

## Expected

TypeScript error or graceful handling (like `tsc` does).

## Actual

```
panic: runtime error: index out of range [-1]

goroutine [running]:
github.com/microsoft/typescript-go/internal/checker.(*Checker).getTypePredicateArgument
        github.com/microsoft/typescript-go/internal/checker/flow.go:2409
github.com/microsoft/typescript-go/internal/checker.(*Checker).narrowTypeByTypePredicate
        github.com/microsoft/typescript-go/internal/checker/flow.go:307
```

## Environment

- **tsgo**: latest
- **TypeScript**: 5.9.3
- **OS**: Linux

## Root Cause

`getTypePredicateArgument` (flow.go:2409) doesn't validate parameter existence before array access, resulting in index -1.

## Suggested Fix

Validate parameter name exists before accessing parameter list, return error instead of panicking.
