// listToDict
// map
// filter
// reduce

// Example for cars
const cars = {
  modelS: { brand: "Tesla", color: "white", price: 79999 },
  corolla: { brand: "Toyota", color: "silver", price: 20000 },
  mustang: { brand: "Ford", color: "red", price: 45000 },
  civic: { brand: "Honda", color: "blue", price: 22000 },
  model3: { brand: "Tesla", color: "black", price: 39999 },
  beetle: { brand: "Volkswagen", color: "yellow", price: 18000 },
};

// Example for students
const students = {
  alice: { age: 20, major: "Computer Science", gpa: 3.8 },
  bob: { age: 19, major: "Mathematics", gpa: 3.2 },
  charlie: { age: 21, major: "History", gpa: 3.5 },
  diana: { age: 22, major: "Biology", gpa: 3.9 },
  eric: { age: 20, major: "Psychology", gpa: 3.6 },
  fiona: { age: 19, major: "Literature", gpa: 3.4 },
};

interface Dict<T> {
  [k: string]: T;
}

function test<T>(value: T, key: string) {
  const keys = Object.keys(value as object);
  const secondKey = keys[1];
  const secondValue = (value as any)[secondKey];
  console.log(key, secondValue);
}

// Array.prototype.map for Dict
function mapDict<T, U>(
  object: Dict<T>,
  callback: (value: T, key: string, obj: Dict<T>) => U
): Dict<U> {
  const result: Dict<U> = {};
  const entry = Object.entries(object);
  for (const [key, value] of entry) {
    result[key] = callback(value as T, key, object);
  }
  return result;
}

// Array.prototype.filter for Dict (po kluczu)
function filterDict<T>(object: Dict<T>, filter: string): Dict<T> {
  const result: Dict<T> = {};
  const entry = Object.entries(object);
  for (const [key, value] of entry) {
    if (key === filter) {
      result[key] = value as T;
    }
  }
  return result;
}

// Array.prototype.reduce for Dict
function reduceDict<T, U>(
  object: Dict<T>,
  callback: (acc: U, value: T, key: string, obj: Dict<T>) => U,
  acc: U
): U {
  let accumulator = acc;
  const entry = Object.entries(object);
  for (const [key, value] of entry) {
    accumulator = callback(accumulator, value as T, key, object);
  }
  return accumulator;
}

//const mapa = mapDict(students, test);
//const filts = filterDict(students, "charlie");
//const totalAge = reduceDict(students, (sum, student) => sum + student.age, 0);

//console.log(filts);
//console.log(totalAge);
