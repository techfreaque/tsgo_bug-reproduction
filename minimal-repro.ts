// Minimal reproduction for tsgo panic: index out of range [-1]

type TypeA = { kind: 'a' };
type TypeB = { kind: 'b' };
type UnionType = TypeA | TypeB;

// Type predicate parameter name doesn't match function parameter
function isTypeA(
  _value: UnionType
): value is TypeA {
  return true;
}

function test(input: UnionType): void {
  if (isTypeA(input)) {
    console.log(input.kind);
  }
}

