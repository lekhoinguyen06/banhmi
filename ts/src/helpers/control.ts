// If else

export function IF(clause: string): string {
  return `IF(${clause})`;
}

export function ELSE(clause: string): string {
  return `ELSE(${clause})`;
}

export function ELSEIF(clause: string): string {
  return `ELSEIF(${clause})`;
}

// Cae matching

export function CASE(clause: string): string {
  return `CASE(${clause})`;
}

// Event

export function WHEN(clause: string): string {
  return `WHEN(${clause})`;
}

export function ON(clause: string): string {
  return `ON(${clause})`;
}

export function DO(clause: string): string {
  return `THEN(${clause})`;
}

export function END(clause: string): string {
  return `END(${clause})`;
}
