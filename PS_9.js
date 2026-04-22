let DATA = "secret information";

class User{
    constructor(name,email){
        this.name = name;
        this.email = email;
    }

    viewData() {
    console.log(`data = ${DATA}`);
}
}

class Admin extends User{
    constructor(name,email){
        super(name,email);
    }
    editData() {
        DATA = "Some new value";
    }
}

let student1 = new User("madhav","abc@gmail.com");
let student2 = new User("sahil","sahil@gmail.com");

let teacher1 = new User("Mam","mam.gmail.com");

let admin1 = new Admin("admin","admin@gmail.com");

