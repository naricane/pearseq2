import { useState } from 'react';
import './App.css'
import RnaForm, { type FormData } from './components/RnaForm.tsx'
import { FrameFormat } from './util.ts';
import { rnaToAminoacids, type AminoacidType } from './decoder.ts';
import Frame from './components/Frame.tsx';

interface AminoacidsShift {
  aa0: Array<AminoacidType> 
  aa1: Array<AminoacidType> 
  aa2: Array<AminoacidType> 
}

export default function App() {
  const [formData, setFormData] = useState<FormData>({
    rna: '',
    format: FrameFormat.Singles,
    onlyProteins: false,
  });

  const [aminoacids, setAminoacids] = useState<AminoacidsShift>(
    {aa0: new Array(), aa1: new Array(), aa2: new Array()}
  );

  const [error, setError] = useState<Error | null>(null);
  
  const generateFrames = () => {
    try {
      setAminoacids({
        aa0: rnaToAminoacids(formData.rna, 0),
        aa1: rnaToAminoacids(formData.rna, 1),
        aa2: rnaToAminoacids(formData.rna, 2)
      });
      setError(null);
    }
    catch (error) {
      if (error instanceof Error) {
        setError(error);
      }
    }
  }

  return (
    <>
      <article className='greeting'>
        <h1>RNA tool</h1>
        <RnaForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={generateFrames}
        />
      </article>

      {error !== null ? (
        <p className='error'>Error! {error.message}</p>
      ) : (          
        <article className='results'>
          <Frame
            index={'1'}
            aminoacids={aminoacids.aa0}
            format={formData.format}
            onlyProteins={formData.onlyProteins}
          />
          <Frame
            index={'2'}
            aminoacids={aminoacids.aa1}
            format={formData.format}
            onlyProteins={formData.onlyProteins}
          />
          <Frame
            index={'3'}
            aminoacids={aminoacids.aa2}
            format={formData.format}
            onlyProteins={formData.onlyProteins}
          />
        </article>
      )}
    </>
  )
}
