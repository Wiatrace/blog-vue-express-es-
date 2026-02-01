import User from "./User.js";
import Post from "./Post.js";

User.hasMany(Post, {
    foreignKey: 'authorId',
    onDelete: 'CASCADE'
})

Post.belongsTo(User, {
    foreignKey: 'authorId'
})

export{
    User,
    Post
}