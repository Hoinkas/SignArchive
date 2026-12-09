import './EmptySign.css'

interface Props{
    openForm: () => void
}

function EmptySign({ openForm }: Props): React.JSX.Element {
    const isLogged = true;

    const openAction = () => {
        return isLogged ? (openForm())
        : window.open('https://tally.so/r/RGJYZJ', '_blank', 'noopener,noreferrer');
    };
    
  return (
    <div className="addItemBox emptySignContainer" onClick={() => openAction()}>
        +
    </div>
  )
}

export default EmptySign
