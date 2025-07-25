import User from "./user.js"
import userFactory from "../factories/userFactory.ts";

class Simulation {
    #supabase
    #userFactory = userFactory
    #usedProfilePics = new Set()
    #users = []
    #usernames

    constructor(supabaseClient, usernames) {
        this.#supabase = supabaseClient
        this.#usernames = usernames
        this.generateUsers()
        console.log("Simulation initialized with users:")

    }

    printUsers() {
        let ourput = []
        this.#users.forEach((user) => {
            const userData = {
                username: user.username,
                profilePicUrl: user.profilePicUrl,
            }
            ourput.push(userData)
        })
        return this.#users
    }

    async generateUsers() {
        console.log("Generating daddy patrth...")
        const usernames = this.#usernames
        const boy_users = usernames["men_usernames"]
        const girl_users = usernames["women_usernames"]
        //const all_users = [...boy_users, ...girl_users]

        // boy users
        for (let i = 0; i < Math.floor(boy_users.length/2); i++) {
            const username = boy_users[i];
            this.#userFactory.set(username, User.userTypes.boy);
        }

        console.log("Generated boy users:", boy_users.length);

        // girl users
        for (let i = 0; i < Math.floor(girl_users.length/2); i++) {
            const username = girl_users[i];
            this.#userFactory.set(username, User.userTypes.girl);
        }

        console.log("Generated girl users:", girl_users.length);

        // Populate profile pics for all users
        this.populateProfilePics(boy_users);
    }

    populateProfilePic(user, g_identifier, pic_num) {
        let index = Math.floor(Math.random() * pic_num) + 1; // Random index from 1 to pic num

        while (this.#usedProfilePics.has(`${g_identifier}${index}`)) {
            index = Math.floor(Math.random() * pic_num) + 1; // Regenerate index if already used
        }

        this.#usedProfilePics.add(`${g_identifier}${index}`);
        const profilePicUrl = this.getProfilePicUrl(index, user.gender);
        user.profilePicUrl = profilePicUrl;
    }

    populateProfilePics(usernames) {
        usernames.forEach((username) => {
            const user = this.#userFactory.get(username);

            if (user.gender == User.userTypes.boy) {
                this.populateProfilePic(user, "B", 70)
            } else {
                this.populateProfilePic(user, "G", 64)
            }
            this.#users.push(user);
        })
    }

    generateImageUrl(index, gender) {
        return `${gender}_${index}.jpg`;
    }

    getProfilePicUrl(index, gender) {
        const image_url = this.generateImageUrl(index, gender);

        const { data, error } = this.#supabase.storage
            .from('profile-pics')
            .getPublicUrl(image_url);

        if (error || !data) {
            console.error('Error fetching image list:', error)
            return null
        }

        return data.publicUrl
    }
}

export default Simulation