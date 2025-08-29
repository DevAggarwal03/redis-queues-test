import { createClient } from "redis";

const client = createClient();

const main = async () => {
    await client.connect();
    while(1){
        try {
            const response = await client.brPop('submissions', 0);
            console.log(response);
            await new Promise(resolve => setTimeout(resolve, 1000))
            console.log('accepted!')
            // return this is to a pubSub or store it in a database
        } catch (error) {
            console.log(error);
        }
    }

}

main();