import React from 'react'
import Components from './Components/Components'

import VirtualDOM from './Components/VirtualDOM'
const App = () => {
  return (
    <div>
      <Components name={prompt('enter name')} age={prompt('enter Agge')}/>
      <VirtualDOM/>



      
    </div>
  )
}





/* Task: Build a "Profile Card React App"

1.✅ **React Folder Structure**: Setup folders for components, assets, and utils.
2.✅ **Virtual DOM Understanding**: Explain in comments how React updates efficiently.
3.✅ **JSX**: Use JSX syntax for building components and rendering elements.
4.✅ **Functional Components**: Use React functional components throughout the app.
5.✅ **Props**: Pass data like name, image, and bio from parent to ProfileCard component.
6.✅ **State**: Manage a simple toggle (e.g., show/hide bio) using `useState`.

 */
export default App
