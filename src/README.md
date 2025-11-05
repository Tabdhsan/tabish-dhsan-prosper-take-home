# Scheduling Module

This module implements assessment slot scheduling for psychologists, finding available appointment pairs that meet business requirements.

## Architecture

The scheduling logic is organized into modular helper functions that are composed in the main `findAssessmentSlots` function:

- **`findAssessmentSlots`**: Main entry point that queries clinicians and orchestrates the scheduling logic
- **`optimizeSlots`**: Filters overlapping slots to maximize the number of bookable appointments (Task 2)
- **`buildAssessmentSlotPairs`**: Creates valid pairs of slots that are on different days and within 7 days of each other (Task 1)
- **`filterPairsByCapacity`**: Validates pairs against clinician daily and weekly appointment limits (Task 3)

Note: Some redundant sorting was removed from helper functions since they're called sequentially in the main function. Sorting can be re-added if these functions need to be used independently.

## Setup

Install dependencies:

```bash
npm install
```

This will install `date-fns`, which is used for date operations (getWeek, getDay, etc.).

## Key Assumptions

1. **Same Provider**: Each appointment in a pair should be with the same provider
2. **Valid Data**: Input data is assumed to be valid (e.g., valid states, valid insurance types as defined in the type system)
3. **Psychologists Only**: This implementation focuses on psychologists only (90-minute assessment slots) as per the requirements
4. **Production-like Environment**: A Prisma mock (`scaffolding/prisma-mock.ts`) is provided to simulate a production database environment

## Project Structure

- **`scheduling.ts`**: Main scheduling logic and helper functions
- **`scaffolding/`**: Test infrastructure and mock data
  - **`prisma-mock.ts`**: Mock Prisma client for database simulation
  - **`tests.ts`**: Test scenarios demonstrating different use cases
  - **`mock-data.ts`**: Test data generated for testing scenarios
- **`types/`**: TypeScript type definitions for appointments, clinicians, patients, etc.
- **`archive/`**: Unused files from the starter code

## Running Tests

Run the test scenarios:

```bash
npx ts-node ./src/scaffolding/tests.ts
```

The tests demonstrate three scenarios:
1. Baseline slots with no existing appointments
2. Overlapping slots (tests the optimization logic)
3. Capacity limits with existing appointments

## AI Use + Other Notes
AI was used to clean up this README and also to build out the mock and test files
I saw Jest was set up but I ended up not using it for the tests

## Final Comments

Thanks so much for the opportunity
This was actually kind of fun!

