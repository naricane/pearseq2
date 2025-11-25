import { FrameFormat } from '../util';
import './RnaForm.css'

export interface FormData {
  rna: string;
  format: FrameFormat;
  onlyProteins: boolean;
}

interface RnaFormProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  onSubmit: () => void;
}

export default function RnaForm({formData, setFormData, onSubmit} : RnaFormProps) {

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form className='rna-form' onSubmit={handleSubmit}>
      <textarea
        name='rna'
        value={formData.rna}
        onChange={e => setFormData({...formData, rna: e.target.value})}
        spellCheck={false}
        placeholder='Valid RNA sequence'
      />
      <div className='rna-form__radios'>
        <fieldset>
          <h3>Amino acid format</h3>
          <label>
              <input
                type='radio'
                name='format'
                checked={formData.format === FrameFormat.Singles}
                onChange={_ => setFormData({...formData, format: FrameFormat.Singles})}
              />
              Singles
          </label>
          <label>
              <input
                type='radio'
                name='format'
                checked={formData.format === FrameFormat.Triples}
                onChange={_ => setFormData({...formData, format: FrameFormat.Triples})}
              />
              Triples
          </label>
        </fieldset>

        <fieldset>
          <h3>Only proteins</h3>
          <label>
              <input
                type='radio'
                name='onlyProteins'
                checked={formData.onlyProteins === true}
                onChange={_ => setFormData({...formData, onlyProteins: true})}
              />
              Yes
          </label>
          <label>
              <input
                type='radio'
                name='onlyProteins'
                checked={formData.onlyProteins === false}
                onChange={_ => setFormData({...formData, onlyProteins: false})}
              />
              No
          </label>
        </fieldset>
      </div>

      <button type='submit'>Translate</button>
    </form>
  );
}
