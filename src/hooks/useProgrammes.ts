import { useEffect, useState } from 'react';
import type { Programme } from '../types/lcac';
import { fetchProgrammes } from '../lib/programmes';

interface ProgrammesState {
  programmes: Programme[];
  isLoading: boolean;
  error: string | null;
}

export function useProgrammes(): ProgrammesState {
  const [state, setState] = useState<ProgrammesState>({
    programmes: [],
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let active = true;

    fetchProgrammes()
      .then((programmes) => {
        if (active) {
          setState({ programmes, isLoading: false, error: null });
        }
      })
      .catch((error: unknown) => {
        if (active) {
          setState({
            programmes: [],
            isLoading: false,
            error:
              error instanceof Error
                ? error.message
                : 'An unexpected error occurred while loading programmes.',
          });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return state;
}
