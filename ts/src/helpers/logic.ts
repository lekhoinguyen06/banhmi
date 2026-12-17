export function AND(...clauses: string[]): string {
  return `AND(${clauses.join(", ")})`;
}

export function OR(...clauses: string[]): string {
  return `OR(${clauses.join(", ")})`;
}

export function NOT(clause: string): string {
  return `NOT(${clause})`;
}

export function EQUAL(left: string, right: string): string {
  return `EQUAL(${left}, ${right})`;
}

export function GREATER_THAN(left: string, right: string): string {
  return `GREATER_THAN(${left}, ${right})`;
}

export function LESS_THAN(left: string, right: string): string {
  return `LESS_THAN(${left}, ${right})`;
}

export function GREATER_THAN_OR_EQUAL(left: string, right: string): string {
  return `GREATER_THAN_OR_EQUAL(${left}, ${right})`;
}

export function LESS_THAN_OR_EQUAL(left: string, right: string): string {
  return `LESS_THAN_OR_EQUAL(${left}, ${right})`;
}
