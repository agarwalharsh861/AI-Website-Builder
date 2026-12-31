import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from '../components/Loading'
import FullPagePreview from '../components/FullPagePreview'
import { useAppContext } from '../context/AppContext'

const PreviewPage = () => {

  const { id } = useParams()
  const {activeProject: project, loadingActiveProject: loading, loadProject, user, loadingUser} = useAppContext()

  useEffect(() => {
    if (loadingUser || !user || !id) return;

    loadProject(id)
  }, [id, user, loadingUser])

  if(loadingUser || loading || !project || project._id !== id){
    return <Loading />;
  }

  

  return (
    <FullPagePreview files={project.files}/>
  )
}

export default PreviewPage