import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { NewPost, Post } from "@/types/post"; // NEW: NewPost

const BASE_URL = process.env.NEXT_PUBLIC_JSON_BASEURL;
// console.log(BASE_URL)

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  keepUnusedDataFor: 3600, 
  endpoints: (build) => ({
    getPosts: build.query<Post[], void>({
      query: () => "/posts",
    }),
  }),
});

export const { useGetPostsQuery } = api;


const postsApi = api.injectEndpoints({
  endpoints: (build) => ({
    // CREATE
    addPost: build.mutation<Post, NewPost>({
      query: (newPost) => ({ url: "/posts", method: "POST", body: newPost }),
      async onQueryStarted(_newPost, { dispatch, queryFulfilled }) {
        try {
          const { data: created } = await queryFulfilled;
          dispatch(
            api.util.updateQueryData("getPosts", undefined, (draft) => {
              draft.unshift({ ...created, id: crypto.randomUUID() });
            }),
          );
        } catch {
          
        }
      },
    }),

    // UPDATE
    updatePost: build.mutation<Post, Pick<Post, "id" | "title" | "body">>({
      query: ({ id, ...changes }) => ({ url: `/posts/${id}`, method: "PATCH", body: changes }),
      async onQueryStarted(updated, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(
            api.util.updateQueryData("getPosts", undefined, (draft) => {
              const post = draft.find((p) => p.id === updated.id);
              if (post) Object.assign(post, updated);
            }),
          );
        } catch {
         
        }
      },
    }),

    // DELETE
    deletePost: build.mutation<void, Post["id"]>({
      query: (id) => ({ url: `/posts/${id}`, method: "DELETE" }),
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
  try {
    await queryFulfilled; 
    dispatch(
      api.util.updateQueryData("getPosts", undefined, (draft) => {
        const index = draft.findIndex((p) => p.id === id);
        if (index !== -1) draft.splice(index, 1);
      }),
    );
  } catch {
    
  }
},
    }),
  }),
});

export const { useAddPostMutation, useUpdatePostMutation, useDeletePostMutation } = postsApi;