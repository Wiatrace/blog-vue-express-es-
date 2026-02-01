import User from "./User.js";
import Post from "./Post.js";

export function initModels(){
    User.hasMany(Post, {foreignKey: 'authorId'})
    Post.belongsTo(User, {foreignKey: 'authorId'})
}