import './SignList.css'
import { useSignList } from '@src/hooks/SignListContext/useSignList'
import SignItem from './SignItem/SignItem'
import { useMemo, useState } from 'react';
import EmptySign from '../EmptySign/EmptySign';
import WholeForm from '../Form/WholeForm';

function SignList(): React.JSX.Element {
  const { filteredSigns } = useSignList()
  const [loadIteration, setLoadIteration] = useState<number>(1);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const signToDisplayPerLoad = useMemo(() => {
    if (window.matchMedia('(max-width: 768px)').matches) return 4;
    if (window.matchMedia('(max-width: 1279px)').matches) return 6;
    return 9;
  }, [])

  const openForm = () => {
    setIsFormOpen(true)
  }

  const closeForm = () => {
    setIsFormOpen(false)
  }

  const signsToDisplay = useMemo(() => {
    return filteredSigns.slice(0, signToDisplayPerLoad * loadIteration);
  }, [filteredSigns, loadIteration, signToDisplayPerLoad]);

  return (
    <div>
      {isFormOpen && <WholeForm closeForm={closeForm}/>}
      <div className="signList">
        <EmptySign openForm={openForm}/>
        {signsToDisplay.map((sign, key) => <SignItem key={key} signSimple={sign} />)}
      </div>

      {/* SHOW "LOAD MORE" BUTTON ONLY IF THERE ARE SIGNS LEFT TO BE SHOWN */}
      {filteredSigns.length > signsToDisplay.length + signToDisplayPerLoad &&
        <div className='loadMoreButton'>
          <button className='primary' onClick={() => setLoadIteration(loadIteration + 1)}>Załaduj więcej</button>
        </div>}
    </div>
  )
}

export default SignList
