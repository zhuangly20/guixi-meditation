import morningMist from '../assets/morning-mist.jpg'

export function AtmosphereBackground() {
  return (
    <div className="atmosphere-background" aria-hidden="true">
      <img src={morningMist} alt="" />
      <span />
    </div>
  )
}
