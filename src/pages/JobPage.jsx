import React from 'react';
import {useParams} from 'react-router-dom'
import Spinner from '../components/Spinner'

const JobPage = () => {
  const {id} = useParams();

  return 
}

const jobLoader = async ({params}) => {
  const response = await fetch(`/api/jobs/${params.id}`)
  const data = await response.json()
  return data
}

export {JobPage as default, jobLoader}