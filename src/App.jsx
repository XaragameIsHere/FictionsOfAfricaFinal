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
            <div className='textbg' style={{ width: '100%', display: 'flow-root' }}>
              <img
                src='https://cdn.sanity.io/images/cctd4ker/production/e15142a2e3c3a54f1ba2357558138189792d6203-1520x720.jpg?w=1920&q=75&fit=clip&auto=format'
                style={{
                  float: 'right',
                  width: '60%',
                  maxWidth: '760px',      // the "maxed out" size, adjust to taste
                  height: 'auto',
                  margin: '0 0 1rem 1.5rem',
                }}
              />

              <h2 style={{ textAlign: 'center' }}>
                Umuofia: A Safari into the past
              </h2>
              <h3>
                Umuofia was a tribe in the primitive lower Niger around the turn of the 19th century. A tribe that strongly resisted liberation from much more primordial traditions of the past. Ultimately falling into irrelevancy due to their resistance towards missionaries attempting to help the tribes of the lower Niger into modernity.
                <br /><br />
                Accounts and histories of this tribe remain scant, yet we are fortunate enough to have the Journals of Reverend James Smith and a Mr. Ronald Brown as archival material
              </h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'row' }}>
              <div className='textbg'>
                <h2 style={{textAlign: 'center'}}>
                  A Welcoming Yet Antiquated Society
                </h2>
                <h3>
                When Mr. Brown made his voyage to Umuofia he found a welcoming climate that was somewhat regressive in its traditions. They gave him a plot of land to open up a church where he taught the tribe literacy and the ways of Christianity, all free of charge. While many in the community didn’t understand his ways, many others saw him as a welcoming space, one where debate was welcomed over their gods and beliefs. This led him to grow a sizable following of members from the tribe. 
                <br/><br/>
                Elders of the tribe did not understand his teachings and this would lead to many conflicts later on down the line


                </h3>
              </div>
                
            </div>
            <div style={{ display: 'flex', flexDirection: 'row' }}>
              <div className='textbg'>
                <h2 style={{textAlign: 'center'}}>
                  Tensions Rising
                </h2>
                <h3>
                  After Some time, Mr. Brown decided to go into retirement. Seeing that his work of spreading civilization was largely finished. Taking up the task behind him was a Reverend James Smith. Who recognized that there was still far more work to be accomplished in spreading Christianity and civilization to the region.
                  <br/><br/>
                  After seeing unspeakable acts like Stillborn mutilation being undertaken by the locals, Reverend Smith decided to take firmer boundaries. Suspending a woman from the church after witnessing such a heinous act.
                  <br/><br/>
                  Despite his attempts to spread his word in peace while still abiding by his morality. The many elder locals remained stubborn in their tolerance. Eventually that stubborness would result in one of the more heinous acts undertaken by the locals.
                </h3>
              </div>
                
            </div>

            <div style={{ display: 'flex', flexDirection: 'row' }}>
              <div className='textbg'>
                <h2 style={{textAlign: 'center'}}>
                  The Church Burning
                </h2>
                <h3>
                  Reverend Smith recounts, that on a bright Sunday afternoon, after church was letting out and some of the elder locals were carrying out a primitive tradition. A well meaning convert that went by the name of Enoch was struck by a cane merely for a having a spirited discussion in the presence of their elders. In pain, Enoch fell to the ground the elder accidentally let his mask fall onto Enoch
                  <br/><br/>
                  Enoch, in fear, fled to the church hoping that Mr. Smith would provide him safety from the furious mob, likely unsure of what they were even angry about.
                  <br /><br />
                  When the mob arrived Reverend Smith Bravely stood his ground. Proclaiming that his house of god is for all and that they were welcome to come join him to peacefully sort out grievances.
                  <br /><br />
                  Hearing that, the mob promptly burned down the church with no casualties, but fear being stricken into his loyal followers.
                  <br/><br/>
                  Members of the mob were fined a total of 250 bags of cowries. A fine easily paid by the tribe
                </h3>
              </div>
                
            </div>

            <div style={{ display: 'flex', flexDirection: 'row' }}>
              <div className='textbg'>
                <h2 style={{textAlign: 'center'}}>
                  The Murder of Messenger Lyle Manning
                </h2>
                <h3>
                  The day after the heinous attack on sacred ground, another horrific act took place. Dutiful Court Messenger Lyle Manning caught wind of a possible planning of yet another violent act against the Queen's government. Hearing this he decides bravely to break up this meeting.
                  <br /><br />
                  After peacefully requesting the crowd to disperse, one man in the crowd moves swiftly and slams the machete into the messenger's head. Killing him instantly, witnesses recount the cowardly man leaving promptly without a word.
                  <br /><br />
                  A day later District Commissioner Brian Bradley would arrive at the strange man's compound only to find his lifeless black and cowardly corpse dangling from a tree.
                </h3>
              </div>
                
            </div>
          </div>
          
          
            
        </div>
              
                
    </div>
  )
}

export default App
