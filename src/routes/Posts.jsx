import PostList from "../compoents/PostList"
import { Outlet } from "react-router-dom";
function App() {

  return(
    <>
      <Outlet/>
      <main>
        <PostList />
      </main>
  </>
  );
}

export default App;

export async function loader(){
  const response = await fetch("http://localhost:8082/posts");
  const resData = await response.json();
  return resData.posts;
  
}
