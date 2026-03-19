# Business Rules

BR01 - A step can be of type `run` or `walk`
BR02 - Step duration must be greater than 0 minutes
BR03 - Duration input is converted from minutes to seconds for timer execution
BR04 - Workout can only start when there is at least one step in the series
BR05 - Steps are executed in the same order they were added
BR06 - When a step reaches zero, the next step starts automatically
BR07 - At 3 seconds remaining, a "Get ready" voice alert is played
BR08 - After the last step, the workout is marked as finished and execution stops
BR09 - Starting a running workout triggers a 3-second spoken countdown before the first step
