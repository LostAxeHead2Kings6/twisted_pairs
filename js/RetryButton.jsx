import '../css/RetryButton.css'

function RetryButton({ onClick }) {
  return (
    <button type="button" className="retry-button" onClick={onClick}>
      <img src="/img/retry.png" alt="" className="retry-button__icon" />
      <span>Retry</span>
    </button>
  )
}

export default RetryButton
