
const resourceContent = {
  1: {
    sections: [
      {
        heading: 'Introduction to DBMS',
        content:
          'A Database Management System (DBMS) is software used to store, organize, retrieve and manage data efficiently.',
      },
      {
        heading: 'Relational Databases',
        content:
          'Relational databases organize data into tables containing rows and columns. Primary keys uniquely identify records, while foreign keys establish relationships between tables.',
      },
      {
        heading: 'SQL Fundamentals',
        content:
          'SQL is used to create, retrieve, update and delete data in relational databases.',
        code: 'SELECT * FROM students;',
      },
      {
        heading: 'Normalization',
        content:
          'Normalization organizes database tables to reduce data redundancy and prevent insertion, deletion and update anomalies.',
      },
      {
        heading: 'ACID Properties',
        content:
          'ACID stands for Atomicity, Consistency, Isolation and Durability. These properties help ensure reliable database transactions.',
      },
    ],
  },

  2: {
    sections: [
      {
        heading: 'Introduction to Operating Systems',
        content:
          'An operating system manages computer hardware and software resources and provides services to applications.',
      },
      {
        heading: 'Process Management',
        content:
          'A process is a program in execution. The operating system manages process creation, scheduling, execution and termination.',
      },
      {
        heading: 'CPU Scheduling',
        content:
          'Common CPU scheduling algorithms include First Come First Served, Shortest Job First, Priority Scheduling and Round Robin.',
      },
      {
        heading: 'Deadlock',
        content:
          'Deadlock occurs when processes wait indefinitely for resources held by one another. Its four necessary conditions are mutual exclusion, hold and wait, no preemption and circular wait.',
      },
      {
        heading: 'Memory Management',
        content:
          'Memory management controls the allocation and deallocation of memory. Common techniques include paging, segmentation and virtual memory.',
      },
    ],
  },

  3: {
    sections: [
      {
        heading: 'Computer Networks — Practice Questions',
        content:
          'These are original practice questions for academic revision, not verified previous-year examination questions.',
      },
      {
        heading: 'Question 1',
        content:
          'Explain the seven layers of the OSI reference model and describe the responsibilities of each layer.',
      },
      {
        heading: 'Question 2',
        content:
          'Differentiate between TCP and UDP with suitable application examples.',
      },
      {
        heading: 'Question 3',
        content:
          'Explain the purpose of IP addressing, subnet masks and default gateways.',
      },
      {
        heading: 'Question 4',
        content:
          'Describe how DNS resolves a domain name into an IP address.',
      },
      {
        heading: 'Question 5',
        content:
          'Differentiate between switches, routers and hubs.',
      },
    ],
  },

  4: {
    sections: [
      {
        heading: 'Introduction to Data Structures',
        content:
          'A data structure is a way of organizing and storing data to support efficient access and modification.',
      },
      {
        heading: 'Arrays',
        content:
          'An array stores elements in indexed positions. Accessing an element by its index generally takes constant time.',
        code: 'int[] numbers = {10, 20, 30, 40};',
      },
      {
        heading: 'Linked Lists',
        content:
          'A linked list consists of nodes containing data and references to other nodes.',
      },
      {
        heading: 'Stacks and Queues',
        content:
          'A stack follows Last In First Out (LIFO), while a standard queue follows First In First Out (FIFO).',
      },
      {
        heading: 'Time Complexity',
        content:
          'Time complexity describes how an algorithm’s running time grows with input size. Common complexities include O(1), O(log n), O(n) and O(n²).',
      },
      {
        heading: 'Linear Search',
        content:
          'Linear search examines elements sequentially until the target is found or all elements have been checked. Its worst-case time complexity is O(n).',
        code: `for (int i = 0; i < numbers.length; i++) {
    if (numbers[i] == target) {
        return i;
    }
}
return -1;`,
      },
    ],
  },

  5: {
    sections: [
      {
        heading: 'Introduction to OOP',
        content:
          'Object-Oriented Programming organizes software around objects that combine data and behavior.',
      },
      {
        heading: 'Classes and Objects',
        content:
          'A class defines the structure and behavior of objects. An object is an instance of a class.',
        code: `class Student {
    String name;
    int age;
}`,
      },
      {
        heading: 'Encapsulation',
        content:
          'Encapsulation combines data and methods within a class and controls access to internal implementation details.',
      },
      {
        heading: 'Inheritance',
        content:
          'Inheritance allows a class to acquire accessible properties and behaviors from another class.',
      },
      {
        heading: 'Polymorphism',
        content:
          'Polymorphism allows a common interface or method contract to support different implementations.',
      },
      {
        heading: 'Abstraction',
        content:
          'Abstraction exposes essential behavior while hiding unnecessary implementation details.',
      },
    ],
  },

  6: {
    sections: [
      {
        heading: 'Software Engineering — Practice Questions',
        content:
          'These are original practice questions designed for academic revision.',
      },
      {
        heading: 'Question 1',
        content:
          'Explain the phases of the Software Development Life Cycle.',
      },
      {
        heading: 'Question 2',
        content:
          'Compare the Waterfall and Agile software development approaches.',
      },
      {
        heading: 'Question 3',
        content:
          'Explain functional and non-functional software requirements with examples.',
      },
      {
        heading: 'Question 4',
        content:
          'Differentiate between black-box and white-box testing.',
      },
      {
        heading: 'Question 5',
        content:
          'Explain the importance of software maintenance and version control.',
      },
    ],
  },

  7: {
    sections: [
      {
        heading: 'Introduction to Digital Electronics',
        content:
          'Digital electronics deals with circuits that represent information using discrete signal levels, commonly binary values.',
      },
      {
        heading: 'Number Systems',
        content:
          'Common number systems include binary, octal, decimal and hexadecimal.',
      },
      {
        heading: 'Logic Gates',
        content:
          'Logic gates perform logical operations on binary inputs. Common gates include AND, OR, NOT, NAND, NOR, XOR and XNOR.',
      },
      {
        heading: 'Boolean Algebra',
        content:
          'Boolean algebra provides mathematical rules for representing and simplifying digital logic expressions.',
      },
      {
        heading: 'Combinational and Sequential Circuits',
        content:
          'Combinational circuits depend on current inputs, while sequential circuits also depend on stored state.',
      },
    ],
  },

  8: {
    sections: [
      {
        heading: 'Engineering Mathematics — Practice Questions',
        content:
          'These are original practice questions for revision of fundamental engineering mathematics concepts.',
      },
      {
        heading: 'Question 1 — Differentiation',
        content:
          'Find the derivative of f(x) = 3x³ + 5x² - 2x + 7.',
      },
      {
        heading: 'Question 2 — Integration',
        content:
          'Evaluate the indefinite integral of 4x³ + 2x.',
      },
      {
        heading: 'Question 3 — Matrices',
        content:
          'Find the determinant of the matrix with rows [2, 3] and [4, 5].',
      },
      {
        heading: 'Question 4 — Differential Equations',
        content:
          'Solve the differential equation dy/dx = 3x².',
      },
      {
        heading: 'Question 5 — Limits',
        content:
          'Evaluate the limit of sin(x)/x as x approaches zero, with x measured in radians.',
      },
    ],
  },
}

export default resourceContent
