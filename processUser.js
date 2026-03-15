function processUserData(users, filterCriteria, fieldToAggregate) {
    const filteredUsers = users.filter((user) => {
        return Object.entries(filterCriteria).every(([key, value]) => user[key] === value);
    });




const aggregatedData = fieldToAggregate.reduce((acc, filed) => {
    acc[filed] = filteredUsers.reduce((sum, user) => sum + user[filed], 0);
    return acc;
}, {})


const transformedData = filteredUsers.map((user) => {
    return {
        id: user.id,
        fullName: `${user.firstName} ${user.lastName}`,
        ...aggregatedData
    }
})

return transformedData;
}

const users = [
    {id: 1, firstName: "Habib", lastName: "Khan", age: 30, score: 90},
    {id: 2, firstName: "Habib", lastName: "Khan", age: 20, score: 90},
    {id: 3, firstName: "Habib", lastName: "Khan", age: 30, score: 80},
]


const filterCriteria = {
    age: 30
}

const fieldToAggregate = ['score', 'age'];

const result = processUserData(users, filterCriteria, fieldToAggregate);


console.log(result);
