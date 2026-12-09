import Loader from '@src/components/Loader/Loader'
import './SignDetailsPanel.css'
import SignDetailsInfo from './SignsDetailsInfo/SignsDetailsInfo'
import { useSign } from '@src/hooks/SignContext/useSign'
import { memo, useState } from 'react'
import YearsDiagram from './YearsDiagram/YearsDiagram'
import MeaningsContainer from './MeaningsContainer/MeaningsContainer'
import WholeForm from '../Form/WholeForm'
import { signApi } from '@src/services/sign.api'

function SignDetailsPanel(): React.JSX.Element {
  const { sign, signLoading, openCloseSidePanel } = useSign()
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);

  if (!sign) return <></>
  if (signLoading) return <Loader/>

  const paddedNumber = (sign.uniqueNumber + "").padStart(4, "0");
  
  function closePanel() {
    if (!sign) return
    openCloseSidePanel(sign.uniqueNumber)
  }

  function deleteSign() {
    if (!sign) return

    signApi.delete(sign.id)
      .catch(err => console.error(err))
      .finally(() => closePanel())
  }

  return (
    <div className="signDetailsContainer">
      <div className='stickyBar'>
        <div className='stickyBarItem'>
          <div className="clickable" onClick={closePanel}> &lt; ZAMKNIJ</div>
          <div>NUMER: #{paddedNumber}</div>
        </div>
        <div className='stickyBarItem'>
          <div className={"formAction"} onClick={() => setIsFormOpen(true)}>EDYTUJ</div>
          <div className={"formAction"} onClick={deleteSign}>USUŃ</div>
        </div>
        
      </div>
      <div className="signDetails">
        <SignDetailsInfo/>
        <YearsDiagram/>
        <MeaningsContainer/>
      </div>
      {isFormOpen && <WholeForm initialSign={sign} closeForm={() => setIsFormOpen(false)}/>}
    </div>
  )
}

export default memo(SignDetailsPanel)
