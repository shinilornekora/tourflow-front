// Типизированные хуки Redux для всех слоёв. Тип корневого состояния слои
// не знают (он собирается в app/store), поэтому селекторы каждого слайса
// описывают только ту часть стора, которую читают.
import { useDispatch, useSelector } from 'react-redux';
import type { ThunkDispatch, UnknownAction } from '@reduxjs/toolkit';

export type AppThunkDispatch = ThunkDispatch<unknown, unknown, UnknownAction>;

export const useAppDispatch = useDispatch.withTypes<AppThunkDispatch>();
export const useAppSelector = useSelector;
