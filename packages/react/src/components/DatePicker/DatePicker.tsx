'use client';

import { withGlobalPrefix } from '../../helpers/with-global-prefix';
import DatePickerPrimitive from 'react-datepicker';
import type { ReactDatePickerCustomHeaderProps } from 'react-datepicker';
import { extractProps } from '../../helpers/extract-props';
import { marginPropDefs } from '../../props/margin.props';
import { cn } from '../../helpers/cn';
import { offset } from '@floating-ui/dom';
import type { DatePickerProps, View } from './DatePicker.props';
import { DatePickerTrigger } from './DatePickerTrigger';
import { DatePickerHeader } from './DatePickerHeader';
import { FormField } from '../FormField/FormField';
import { useIds } from '../../hooks/use-ids';
import { mergeIds } from '../../helpers/merge-ids';
import { forwardRef, useState } from 'react';
import type { ComponentRef, MouseEvent, KeyboardEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';

const COMPONENT_NAME = 'DatePicker';
const componentClassName = withGlobalPrefix(COMPONENT_NAME);

type DatePickerElement = ComponentRef<'button'>;

// react-datepicker's `popperContainer` expects a component that portals its
// children — Base UI has no standalone exported Portal primitive to swap in
// for Radix's `Portal.Root`, so this mirrors it directly on createPortal.
const PopperPortal = ({ children }: { children: ReactNode }) =>
  createPortal(children, document.body);

/**
 * Use DatePicker when a user needs to specify a single date via an
 * expandable calendar. It is built on the React Datepicker library and only
 * supports single-date selection — range and multi-date selection are not
 * supported.
 *
 * For faster, manual date entry without a calendar, use DateInput instead.
 *
 * @summary A field for selecting a single date from an expandable calendar.
 */
export const DatePicker = forwardRef<DatePickerElement, DatePickerProps>((props, ref) => {
  const {
    className,
    onChange,
    onSelect,
    onCalendarOpen,
    onCalendarClose,
    validationStatus,
    validationText,
    label,
    labelVariant,
    helperText,
    id: providedId,
    disabled,
    readOnly,
    required,
    disableTodayIndicator,
    ...datePickerProps
  } = extractProps(props, marginPropDefs);

  const [calendarOpen, setCalendarOpen] = useState(false);
  const [view, setView] = useState<View>('days');

  const { id, labelId, helperTextId, validationTextId } = useIds({
    providedId,
    prefix: 'date-picker',
  });

  const showValidation = Boolean(!readOnly && !disabled);

  const formFieldProps = {
    id,
    labelId,
    helperTextId,
    validationTextId,
    label,
    labelVariant,
    helperText,
    validationText: showValidation ? validationText : undefined,
    validationStatus: showValidation ? validationStatus : undefined,
    required,
  };

  const ariaDescribedbyValue = mergeIds(
    !!helperText ? helperTextId : undefined,
    showValidation && validationStatus !== undefined && validationText !== undefined
      ? validationTextId
      : undefined
  );

  const prevView: { [key in View]: View } = {
    days: 'days',
    months: 'days',
    years: 'months',
  };

  const nextView: { [key in View]: View } = {
    days: 'months',
    months: 'years',
    years: 'days',
  };

  const handleChange = (
    date: Date | null,
    event?: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>
  ) => {
    if (onChange !== undefined) {
      onChange(date, event);
    }
  };

  const handleSelect = (
    date: Date | null,
    event?: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>
  ) => {
    if (view !== 'days') {
      setView(prevView[view]);
    }
    if (onSelect !== undefined) {
      onSelect(date, event);
    }
  };

  const handleCalendarOpen = () => {
    setCalendarOpen(true);
    if (onCalendarOpen) {
      onCalendarOpen();
    }
  };

  const handleCalendarClose = () => {
    setCalendarOpen(false);
    setView('days');
    if (onCalendarClose) {
      onCalendarClose();
    }
  };

  const customComponents = {
    customInput: (
      <DatePickerTrigger
        ref={ref}
        className=""
        data-calendar-state={calendarOpen ? 'open' : 'closed'}
      />
    ),
    renderCustomHeader: (props: ReactDatePickerCustomHeaderProps) => (
      <DatePickerHeader
        {...props}
        view={view}
        onClick={() => {
          setView(nextView[view]);
        }}
        disableTodayIndicator={disableTodayIndicator}
      />
    ),
  };

  const isInvalid = showValidation && validationStatus === 'invalid';

  const ariaProps = {
    'aria-labelledby': labelId,
    'aria-describedby': ariaDescribedbyValue,
    'aria-invalid': isInvalid ? true : undefined,
    'aria-errormessage': isInvalid && validationText !== undefined ? validationTextId : undefined,
  };

  const classNameProps = {
    calendarClassName: `${componentClassName}Calendar`,
    dayClassName: () => `${componentClassName}Day`,
    weekClassName: () => `${componentClassName}Week`,
    monthClassName: () => `${componentClassName}Month`,
    yearClassName: () => `${componentClassName}Year`,
    popperClassName: `${componentClassName}Popper`,
  };

  const defaultProps = {
    required,
    disabled,
    readOnly,
    calendarStartDay: 1,
    showIcon: false,
    dateFormat: 'dd/MM/yyyy',
    formatWeekDay: (day: Date) => day.toString().charAt(0),
  };

  const popperProps = {
    showPopperArrow: false,
    popperModifiers: [offset(-6)],
    popperPlacement: 'bottom-start',
    popperProps: { strategy: 'fixed' },
    popperContainer: PopperPortal,
  };

  const eventHandlingProps = {
    onChange: handleChange,
    onSelect: handleSelect,
    onCalendarClose: handleCalendarClose,
    onCalendarOpen: handleCalendarOpen,
  };

  const stateProps = {
    showMonthYearPicker: view === 'months',
    showYearPicker: view === 'years',
    shouldCloseOnSelect: view === 'days',
    closeOnScroll: true,
  };

  const reactDatePickerProps = {
    ...eventHandlingProps,
    ...defaultProps,
    ...ariaProps,
    ...popperProps,
    ...classNameProps,
    ...stateProps,
    ...customComponents,
    ...datePickerProps,
  };

  return (
    <FormField
      className={cn(componentClassName, className)}
      data-testid={(datePickerProps['data-testid'] as string) || componentClassName}
      {...formFieldProps}
    >
      <DatePickerPrimitive
        {...reactDatePickerProps}
        // @ts-expect-error having to be explicit about these types to ensure onChange type is correct
        selectsRange={false}
        // @ts-expect-error having to be explicit about these types to ensure onChange type is correct
        selectsMultiple={false}
      />
    </FormField>
  );
});

DatePicker.displayName = COMPONENT_NAME;
