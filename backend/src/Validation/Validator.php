<?php

namespace App\Validation;

class Validator
{
    private array $errors = [];

    public function validate(array $data, array $rules): bool
    {
        $this->errors = [];

        foreach ($rules as $field => $ruleString) {
            $value = $data[$field] ?? null;
            $fieldRules = explode('|', $ruleString);

            foreach ($fieldRules as $rule) {
                if ($rule === 'required') {
                    if ($value === null || trim((string) $value) === '') {
                        $this->errors[$field] = ucfirst(str_replace('_', ' ', $field)) . ' is required.';
                        break;
                    }
                }

                if ($rule === 'email') {
                    if ($value !== null && !filter_var($value, FILTER_VALIDATE_EMAIL)) {
                        $this->errors[$field] = 'Please enter a valid email address.';
                        break;
                    }
                }

                if ($rule === 'url') {
                    if ($value !== null && trim((string) $value) !== '' && !filter_var($value, FILTER_VALIDATE_URL)) {
                        $this->errors[$field] = 'Please enter a valid URL.';
                        break;
                    }
                }

                if (str_starts_with($rule, 'max:')) {
                    $max = (int) substr($rule, 4);
                    if ($value !== null && strlen((string) $value) > $max) {
                        $this->errors[$field] = ucfirst(str_replace('_', ' ', $field)) . " must not exceed {$max} characters.";
                        break;
                    }
                }

                if (str_starts_with($rule, 'min:')) {
                    $min = (int) substr($rule, 4);
                    if ($value !== null && strlen((string) $value) < $min) {
                        $this->errors[$field] = ucfirst(str_replace('_', ' ', $field)) . " must be at least {$min} characters.";
                        break;
                    }
                }
            }
        }

        return empty($this->errors);
    }

    public function errors(): array
    {
        return $this->errors;
    }
}
