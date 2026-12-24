import { useState } from 'react';
import { submitErrorMessage } from '../lib/api.js';

/** Runs a form request. `status` is 'idle', 'sending', 'sent' or 'failed'. */
export function useSubmit(send) {
  const [state, setState] = useState({ status: 'idle', error: null });

  async function submit(values) {
    setState({ status: 'sending', error: null });
    try {
      await send(values);
      setState({ status: 'sent', error: null });
    } catch (error) {
      setState({ status: 'failed', error: submitErrorMessage(error) });
    }
  }

  return { ...state, submit };
}
