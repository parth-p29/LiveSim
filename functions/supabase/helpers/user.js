
class User {
    #username
    #gender
    #profilePicUrl
    #comments

    static userTypes = {
        boy: "boy",
        girl: "girl"
    }

    constructor(username, gender, profilePicUrl=null) {
        this.#username = username
        this.#gender = gender
        this.#profilePicUrl = profilePicUrl
        this.#comments = []
    }

    get username() {
        return this.#username
    }

    get gender() {
        return this.#gender
    }

    get profilePicUrl() {
        return this.#profilePicUrl
    }

    set profilePicUrl(url) {
        this.#profilePicUrl = url
    }
}

export default User