import { Link } from 'react-router'
import PageTitle from '../components/PageTitle.jsx'

export default function NotFound() {
  return (
    <>
      <PageTitle title="This page doesn’t exist">The address may have changed or been typed wrongly.</PageTitle>
      <div className="wrap py-14"><Link to="/portfolio/" className="button button-main">See my work</Link></div>
    </>
  )
}
