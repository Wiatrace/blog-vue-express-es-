import client from "../config/elastic.js";

export async function indexPost(post) {
    await client.index({
        index: 'posts',
        id: post.id,
        document: {
            title: post.title,
            content: post.content,
            authorId: post.authorId,
            createdAt: post.createdAt
        },
        refresh: 'wait_for'
    })
}

export async function updatePostIndex(post){
    return client.update({
        index: 'posts',
        id: post.id.toString(),
        doc: {
            title: post.title,
            content: post.content,
            authorId: post.authorId,
            createdAt: post.createdAt
        }
    })
}

export async function removePostFromIndex(postId){
    await client.delete({
        index: 'posts',
        id: postId
    })
}