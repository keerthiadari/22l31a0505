const axios = require('axios');

async function register() {
  try {
    const response = await axios.post('http://20.244.56.144/evaluation-service/auth', {
      email: "keerthiadari29@gmail.com",  
      name: "keerthi adari",          
      mobileNo: "6305468381",        
      githubUsername: "keerthiadari", 
      clientID: '64460242-46eb-4fc5-bdae-5bfc11911bf4',  
      clientSecret: 'SKSukYCxkdAZeryH' ,  
      rollNo: "22L31A0505",              
      accessCode: "YzuJeU"          
    });

    console.log("✅ Success:", response.data);
  } catch (error) {
    if (error.response) {
      console.error("❌ Error:", error.response.data);
    } else {
      console.error("❌ Error:", error.message);
    }
  }
}

register();