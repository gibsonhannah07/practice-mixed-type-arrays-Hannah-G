//Task 1: Create the profile//
let profile = [
    "Justin Jefferson",
    26,
    true,
    "Minnesota",
    ["running", "playing football", "reading"]
];

//Task 2: Access and log profile details//
console.log("User's name:", profile[0]);
console.log("2nd Hobby:", profile[4][1]);

//Task 3: Modify the profile//
profile[1] = 27;
profile[4].push("skiing");

//Task 4: Display the updated profile//
console.log("Modified Profile:", profile);
