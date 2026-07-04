class User {
      constructor(name, password) {
            this.name = name;
            this.password = password;
      }
      getname() {
            return this.name;
      }
      setname(name) {
            this.name = name;
      }
}

const data = () => {
      console.log("trying to get data") ;
}

const posts =[
      {
            title : "post 1" ,
            content : "this is the content of post 1" ,
            value : 12 ,
      }
      ,
      {
            title : "post 2" ,
            content : "this is the content of post 2" ,
            value : 15 ,
      }
]
export { User , data , posts } ;


