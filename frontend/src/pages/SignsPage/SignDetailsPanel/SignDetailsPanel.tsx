import Loader from '@src/components/Loader/Loader'
import './SignDetailsPanel.css'
import SignDetailsInfo from './SignsDetailsInfo/SignsDetailsInfo'
import { useSign } from '@src/hooks/SignContext/useSign'
import { memo, useState } from 'react'
import YearsDiagram from './YearsDiagram/YearsDiagram'
import MeaningsContainer from './MeaningsContainer/MeaningsContainer'
import WholeForm from '../Form/WholeForm'

function SignDetailsPanel(): React.JSX.Element {
  const { sign, signLoading, openCloseSidePanel } = useSign()

  if (!sign) return <></>
  if (signLoading) return <Loader/>

  const paddedNumber = (sign.uniqueNumber + "").padStart(4, "0");
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);

  return (
    <div className="signDetailsContainer">
      <div className='stickyBar'>
        <div className='stickyBarItem'>
          <div className="clickable" onClick={() => openCloseSidePanel(sign.uniqueNumber)}> &lt; ZAMKNIJ</div>
          <div>NUMER: #{paddedNumber}</div>
        </div>
        <div className='stickyBarItem'>
          <div className={"formAction"} onClick={() => setIsFormOpen(true)}>EDYTUJ</div>
          <div className={"formAction"}>USUŃ</div>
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
