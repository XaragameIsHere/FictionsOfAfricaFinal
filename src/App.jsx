import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
  
    <div id="root" style={{  overflow: 'hidden', position: 'relative',  backgroundPosition: 'center', backgroundSize: 'cover', backgroundRepeat: 'no-repeat', width: '100%', height: '100vh'}}>
        <div style={{display: "flex", flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', boxSizing: 'border-box', backgroundColor: '#000000', width: '100%', minHeight: '100px', padding: '0 50px'}}>
            <h1>Primitive Africa Archives</h1>
            <div>
              <button><h1 style={{margin: 0, padding: 10, textAlign: 'right'}}>Learn</h1></button>
              <button><h1 style={{margin: 0, padding: 10, textAlign: 'right'}}>Donate</h1></button>
              <button><h1 style={{margin: 0, padding: 10, textAlign: 'right'}}>Search</h1></button>
            </div>
        </div>  
        <div id="page-content" style={{margin: 0, overflowY: 'scroll', display: 'flex', height: '100%', justifyContent: 'space-around'}}>
          
          <div style={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'row' }}>
              
              <div className='textbg'>
                <h2 style={{textAlign: 'center'}}>
                  Umuofia: A Safari into the past
                </h2>
                <h3>
                Umuofia was a tribe in the primitive lower Niger around the turn of the 19th century. A tribe that strongly resisted liberation from much more primordial traditions of the past. Ultimately falling into irrelevancy due to their resistance towards missionaries attempting to help the tribes of the lower Niger into modernity. 
                <br/><br/>
                Accounts and histories of this tribe remain scant, yet we are fortunate enough to have the Journals of Reverend James Smith and a Mr. Ronald Brown as archival material

                </h3>
              </div>
              <img src='favicon.svg' style={{ flex: 2, height: 'auto', display: 'block' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'row' }}>
              <div className='textbg'>
                <h2 style={{textAlign: 'center'}}>
                  A Welcoming Yet Antiquated Society
                </h2>
                <h3>
                Umuofia was a tribe in the primitive lower Niger around the turn of the 19th century. A tribe that strongly resisted liberation from much more primordial traditions of the past. Ultimately falling into irrelevancy due to their resistance towards missionaries attempting to help the tribes of the lower Niger into modernity. 
                <br/><br/>
                Accounts and histories of this tribe remain scant, yet we are fortunate enough to have the Journals of Reverend James Smith and a Mr. Ronald Brown as archival material

                </h3>
              </div>
                
            </div>
          </div>
          
          
            
        </div>
              
                
    </div>
  )
}

export default App
