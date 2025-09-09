import React from 'react'
import ReactDOM from 'react-dom/client'
import {RouterProvider, createBrowserRouter} from "react-router-dom";
import App, {loader as postsLoader} from './routes/Posts'
import './index.css'
import PostDetails, {loader as postDetailsLoader} from './routes/PostDetails';
import NewPost, {action as newPostsAction} from './routes/NewPost';
import RouteLayout from './routes/RouteLayout';

const router = createBrowserRouter([
  {path:"/", element:<RouteLayout/>, 
    children:[
      {path:"/", 
        element: <App/>,
        loader: postsLoader,
        children:[
          {path:"/create-post", element:<NewPost/>, action:newPostsAction} ,
          {path: "/:id", element:<PostDetails/> , loader: postDetailsLoader     } 
      ]}, //domain
  ]},
  
]);
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router}/>
  </React.StrictMode>
)
