  import User from "../helpers/user.js";

  class UserFactory {
    private static cache = new Map<string, User>();

    static set(username: string, gender: string): void {
      if (!this.cache.has(username)) {

        const user = new User(username, gender);
        this.cache.set(username, user);
      }
    }

    static get(username: string): User {
      if (this.cache.has(username)) {
        return this.cache.get(username);
      }
    }

    static clear(): void {
      this.cache.clear();
    }
  }

  export default UserFactory;
