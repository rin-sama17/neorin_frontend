'use client'

import { Formik, Form } from 'formik'
import { useSliderMutations } from '@/hooks/admin'
import TextField from '@/components/forms/TextField'
import TextareaField from '@/components/forms/TextareaField'
import SelectField from '@/components/forms/SelectField'
import SortField from '@/components/forms/SortField'
import ImageUploader from '@/components/forms/ImageUploader'
import FormContainer from '@/components/forms/FormContainer'
import FormGrid from '@/components/forms/FormGrid'
import FormSection from '@/components/forms/FormSection'
import FormActions from '@/components/forms/FormActions'
import Link from 'next/link'
import CreateSliderForm from './CreateSliderForm'

export default function CreateSliderPage() {
    const { createSlider } = useSliderMutations()

    return (
      <CreateSliderForm
      ></CreateSliderForm>
    )
}